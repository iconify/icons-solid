import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/o5-y3cb0w.css';
import '../../css/a/a8vpa8bgt.css';
import '../../css/v/vkkm2cb8i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="o5-y3cb0w"/><path class="a8vpa8bgt"/><path class="vkkm2cb8i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:gem"} {...others} />);
}

export default Component;
