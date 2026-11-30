import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/ivg5p4boe.css';
import '../../css/i/iu65qjbfk.css';
import '../../css/s/sgayojyue.css';
import '../../css/t/t2ijmz30c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ivg5p4boe"/><path class="iu65qjbfk"/><path class="sgayojyue"/><path class="t2ijmz30c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bug"} {...others} />);
}

export default Component;
