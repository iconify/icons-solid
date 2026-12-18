import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/f/f8f_xbc6l.css';
import '../../css/a/a0b_uokvj.css';
import '../../css/k/ks54bqq3w.css';
import '../../css/t/tnvshusni.css';
import '../../css/o/o8v3_x9rq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="f8f_xbc6l"/><path class="a0b_uokvj"/><path class="ks54bqq3w"/><path class="tnvshusni"/><path class="o8v3_x9rq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:wifi-off"} {...others} />);
}

export default Component;
