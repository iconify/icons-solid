import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rcua4dbrj.css';
import '../../css/c/cyxd8rb5q.css';
import '../../css/y/yqe1y4b9d.css';
import '../../css/t/tldhyvbbn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="rcua4dbrj"/><path class="cyxd8rb5q"/><path class="yqe1y4b9d"/><path class="tldhyvbbn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:ruler"} {...others} />);
}

export default Component;
