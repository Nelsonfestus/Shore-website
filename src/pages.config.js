/**
 * pages.config.js - Page routing configuration
 * 
 * This file is AUTO-GENERATED. Do not add imports or modify PAGES manually.
 * Pages are auto-registered when you create files in the ./pages/ folder.
 * 
 * THE ONLY EDITABLE VALUE: mainPage
 * This controls which page is the landing page (shown when users visit the app).
 * 
 * Example file structure:
 * 
 *   import HomePage from './pages/HomePage';
 *   import Dashboard from './pages/Dashboard';
 *   import Settings from './pages/Settings';
 *   
 *   export const PAGES = {
 *       "HomePage": HomePage,
 *       "Dashboard": Dashboard,
 *       "Settings": Settings,
 *   }
 *   
 *   export const pagesConfig = {
 *       mainPage: "HomePage",
 *       Pages: PAGES,
 *   };
 * 
 * Example with Layout (wraps all pages):
 *
 *   import Home from './pages/Home';
 *   import Settings from './pages/Settings';
 *   import __Layout from './Layout.jsx';
 *
 *   export const PAGES = {
 *       "Home": Home,
 *       "Settings": Settings,
 *   }
 *
 *   export const pagesConfig = {
 *       mainPage: "Home",
 *       Pages: PAGES,
 *       Layout: __Layout,
 *   };
 *
 * To change the main page from HomePage to Dashboard, use find_replace:
 *   Old: mainPage: "HomePage",
 *   New: mainPage: "Dashboard",
 *
 * The mainPage value must match a key in the PAGES object exactly.
 */
import About from './pages/About';
import AcquisitionInterim from './pages/AcquisitionInterim';
import AcquisitionMassRPO from './pages/AcquisitionMassRPO';
import AcquisitionProfessional from './pages/AcquisitionProfessional';
import AcquisitionSearch from './pages/AcquisitionSearch';
import AcquisitionSearchProfessionalRecruitment from './pages/AcquisitionSearchProfessionalRecruitment';
import AcquisitionTalentMapping from './pages/AcquisitionTalentMapping';
import Assessment from './pages/Assessment';
import AssessmentBehavioral from './pages/AssessmentBehavioral';
import AssessmentCenters from './pages/AssessmentCenters';
import AssessmentCustomTalent from './pages/AssessmentCustomTalent';
import AssessmentLeadershipCompetency from './pages/AssessmentLeadershipCompetency';
import CaseStudies from './pages/CaseStudies';
import CompensationGuide from './pages/CompensationGuide';
import ExecutiveSearch from './pages/ExecutiveSearch';
import ExecutiveSearchBoardSolutions from './pages/ExecutiveSearchBoardSolutions';
import ExecutiveSearchCSuite from './pages/ExecutiveSearchCSuite';
import ExecutiveSearchInterim from './pages/ExecutiveSearchInterim';
import ExecutiveSearchSeniorLeadership from './pages/ExecutiveSearchSeniorLeadership';
import ExecutiveSearchTalentMapping from './pages/ExecutiveSearchTalentMapping';
import Executives from './pages/Executives';
import Home from './pages/Home';
import Industries from './pages/Industries';
import InterviewPlaybooks from './pages/InterviewPlaybooks';
import LeadershipDevelopment from './pages/LeadershipDevelopment';
import LeadershipDevelopmentChangeManagement from './pages/LeadershipDevelopmentChangeManagement';
import LeadershipDevelopmentExecutiveCoaching from './pages/LeadershipDevelopmentExecutiveCoaching';
import LeadershipDevelopmentGrowthPlans from './pages/LeadershipDevelopmentGrowthPlans';
import LeadershipDevelopmentProfessional from './pages/LeadershipDevelopmentProfessional';
import LeadershipDevelopmentShoreUniversity from './pages/LeadershipDevelopmentShoreUniversity';
import LeadershipDevelopmentStrategicOnboarding from './pages/LeadershipDevelopmentStrategicOnboarding';
import LeadershipDevelopmentTraining from './pages/LeadershipDevelopmentTraining';
import LeadershipFrameworks from './pages/LeadershipFrameworks';
import MxOutlookQ4 from './pages/MxOutlookQ4';
import NearshoringPlaybook from './pages/NearshoringPlaybook';
import NotFound from './pages/NotFound';
import OrganizationalTransformation from './pages/OrganizationalTransformation';
import Outplacement from './pages/Outplacement';
import OutplacementEjecutivo from './pages/OutplacementEjecutivo';
import OutplacementGrupal from './pages/OutplacementGrupal';
import OutplacementProfessional from './pages/OutplacementProfessional';
import Privacy from './pages/Privacy';
import SalaryGuide from './pages/SalaryGuide';
import WorkforceSolutions from './pages/WorkforceSolutions';
import __Layout from './Layout.jsx';


export const PAGES = {
    "About": About,
    "AcquisitionInterim": AcquisitionInterim,
    "AcquisitionMassRPO": AcquisitionMassRPO,
    "AcquisitionProfessional": AcquisitionProfessional,
    "AcquisitionSearch": AcquisitionSearch,
    "AcquisitionSearchProfessionalRecruitment": AcquisitionSearchProfessionalRecruitment,
    "AcquisitionTalentMapping": AcquisitionTalentMapping,
    "Assessment": Assessment,
    "AssessmentBehavioral": AssessmentBehavioral,
    "AssessmentCenters": AssessmentCenters,
    "AssessmentCustomTalent": AssessmentCustomTalent,
    "AssessmentLeadershipCompetency": AssessmentLeadershipCompetency,
    "CaseStudies": CaseStudies,
    "CompensationGuide": CompensationGuide,
    "ExecutiveSearch": ExecutiveSearch,
    "ExecutiveSearchBoardSolutions": ExecutiveSearchBoardSolutions,
    "ExecutiveSearchCSuite": ExecutiveSearchCSuite,
    "ExecutiveSearchInterim": ExecutiveSearchInterim,
    "ExecutiveSearchSeniorLeadership": ExecutiveSearchSeniorLeadership,
    "ExecutiveSearchTalentMapping": ExecutiveSearchTalentMapping,
    "Executives": Executives,
    "Home": Home,
    "Industries": Industries,
    "InterviewPlaybooks": InterviewPlaybooks,
    "LeadershipDevelopment": LeadershipDevelopment,
    "LeadershipDevelopmentChangeManagement": LeadershipDevelopmentChangeManagement,
    "LeadershipDevelopmentExecutiveCoaching": LeadershipDevelopmentExecutiveCoaching,
    "LeadershipDevelopmentGrowthPlans": LeadershipDevelopmentGrowthPlans,
    "LeadershipDevelopmentProfessional": LeadershipDevelopmentProfessional,
    "LeadershipDevelopmentShoreUniversity": LeadershipDevelopmentShoreUniversity,
    "LeadershipDevelopmentStrategicOnboarding": LeadershipDevelopmentStrategicOnboarding,
    "LeadershipDevelopmentTraining": LeadershipDevelopmentTraining,
    "LeadershipFrameworks": LeadershipFrameworks,
    "MxOutlookQ4": MxOutlookQ4,
    "NearshoringPlaybook": NearshoringPlaybook,
    "NotFound": NotFound,
    "OrganizationalTransformation": OrganizationalTransformation,
    "Outplacement": Outplacement,
    "OutplacementEjecutivo": OutplacementEjecutivo,
    "OutplacementGrupal": OutplacementGrupal,
    "OutplacementProfessional": OutplacementProfessional,
    "Privacy": Privacy,
    "SalaryGuide": SalaryGuide,
    "WorkforceSolutions": WorkforceSolutions,
}

export const pagesConfig = {
    mainPage: "Home",
    Pages: PAGES,
    Layout: __Layout,
};