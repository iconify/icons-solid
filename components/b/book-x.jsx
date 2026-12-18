import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/aqc3b4bvw.css';
import '../../css/n/nzb2abcxw.css';
import '../../css/j/jhvqjybjh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="aqc3b4bvw"/><path class="nzb2abcxw"/><path class="jhvqjybjh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:book-x"} {...others} />);
}

export default Component;
