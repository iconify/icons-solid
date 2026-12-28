import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wjcralbgb.css';
import '../../css/c/c69tzz_ao.css';
import '../../css/x/x01tv3b7d.css';
import '../../css/q/qsb2wdkcm.css';
import '../../css/o/or-s3ab2l.css';
import '../../css/o/oidwmib6t.css';
import '../../css/q/q8rlsqbfu.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wjcralbgb"/><path class="c69tzz_ao"/><path class="x01tv3b7d"/><path class="qsb2wdkcm"/><path class="or-s3ab2l"/><path class="oidwmib6t"/><path class="q8rlsqbfu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"token:grav"} {...others} />);
}

export default Component;
