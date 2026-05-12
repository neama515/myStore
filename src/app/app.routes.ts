import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { Home as LayoutHome} from './layout/home/home';
import { ProductList } from './layout/product-list/product-list';
import { Login } from './login/login';
import { Dashboard } from './dashboard/dashboard';
import { Home } from './dashboard/home/home';
import { Users } from './dashboard/users/users';
import { AddUsers } from './dashboard/add-users/add-users';
import { NotFound } from './not-found/not-found';
import { ProductDetails } from './layout/product-details/product-details';
import { Account } from './layout/account/account';
import { userGuardGuard } from './core/guards/user-guard-guard';
import { Signup } from './layout/signup/signup';
import { checkSignupGuard } from './core/guards/check-signup-guard';
import { adminMatchGuardGuard } from './core/guards/admin-match-guard-guard';
import { ProductDetailsResolver } from './core/resolvers/product-details.resolver';

export const routes: Routes = [

{path:'',component:Layout,children:[


{path:'',redirectTo:'home',pathMatch:'full'},
{path:'home',component:LayoutHome},
{path:'products',component:ProductList},
{path:'product/:slug',component:ProductDetails,resolve:{product:ProductDetailsResolver}},
{path:'login',component:Login},
{path:'account',component:Account,canActivate:[userGuardGuard]},
{path:'signup',component:Signup,canDeactivate:[checkSignupGuard]},

]},{path:'dashboard',loadComponent:()=>import('./dashboard/dashboard').then(c=>c.Dashboard),canMatch:[adminMatchGuardGuard]
,children:[


{path:'',redirectTo:'home',pathMatch:'full'},
{path:'home',component:Home},
{path:'users',component:Users},
{path:'adduser',component:AddUsers},

]},{path:'**',component:NotFound}



];
