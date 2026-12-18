import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/oxcljcb8f.css';
import '../../css/z/z1nt6vqpr.css';
import '../../css/a/a65ahixxi.css';
import '../../css/l/ltihow8lj.css';
import '../../css/s/sicy-jbmw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="oxcljcb8f"/><path class="z1nt6vqpr"/><path class="a65ahixxi"/><path class="ltihow8lj"/><path class="sicy-jbmw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:format-circle"} {...others} />);
}

export default Component;
