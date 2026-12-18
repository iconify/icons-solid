import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y4vmc6bfj.css';
import '../../css/c/c1e04zbpc.css';
import '../../css/r/r191odb0d.css';
import '../../css/z/z9bj3vboe.css';
import '../../css/u/uktfrobwx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="y4vmc6bfj"/><path class="c1e04zbpc"/><path class="r191odb0d"/><path class="z9bj3vboe"/><path class="uktfrobwx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:waypoints"} {...others} />);
}

export default Component;
