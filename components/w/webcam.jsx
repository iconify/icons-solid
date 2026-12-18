import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b1dk92bgj.css';
import '../../css/b/bb15qcz2p.css';
import '../../css/g/ga96xlbjk.css';
import '../../css/y/ydamyjurx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b1dk92bgj"/><path class="bb15qcz2p"/><path class="ga96xlbjk"/><path class="ydamyjurx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:webcam"} {...others} />);
}

export default Component;
