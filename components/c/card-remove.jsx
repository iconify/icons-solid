import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/brxz4pbyf.css';
import '../../css/m/m4k57zndv.css';
import '../../css/u/uq-_5wbsq.css';
import '../../css/l/leff18bgh.css';
import '../../css/j/j6w1n0bsz.css';
import '../../css/e/eu9eu6b7h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="brxz4pbyf"/><path class="m4k57zndv"/><path class="uq-_5wbsq"/><path class="leff18bgh"/><path class="j6w1n0bsz"/><path class="eu9eu6b7h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-remove"} {...others} />);
}

export default Component;
