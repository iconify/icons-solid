import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/aisj_acap.css';
import '../../css/m/mwm0_g2qv.css';
import '../../css/u/ufpv1kz3q.css';
import '../../css/a/agk8wicok.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="aisj_acap"/><path class="mwm0_g2qv"/><path class="ufpv1kz3q"/><path class="agk8wicok"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:sonarqubecommunitybuild-wordmark"} {...others} />);
}

export default Component;
