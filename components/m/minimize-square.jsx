import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fowo-6w1j.css';
import '../../css/l/lyvoucbpb.css';
import '../../css/z/z6sedpbfs.css';
import '../../css/u/u2h34e-rs.css';
import '../../css/q/q0hmrubtc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fowo-6w1j"/><path class="lyvoucbpb"/><path class="z6sedpbfs"/><path class="u2h34e-rs"/><path class="q0hmrubtc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:minimize-square"} {...others} />);
}

export default Component;
