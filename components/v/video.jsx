import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yyezfnbsj.css';
import '../../css/g/go0-jrb8j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="yyezfnbsj"/><path class="go0-jrb8j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:video"} {...others} />);
}

export default Component;
