import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lkhhwtbyx.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yet_0lbjy.css';
import '../../css/j/jr_uv_b2o.css';
import '../../css/f/fr9t_sbot.css';
import '../../css/h/hn167e66e.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lkhhwtbyx secondary"/><g class="dt0cm9dhy primary"><path class="yet_0lbjy"/><path class="jr_uv_b2o"/><path class="fr9t_sbot"/><path class="hn167e66e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:perplexity-duo"} {...others} />);
}

export default Component;
