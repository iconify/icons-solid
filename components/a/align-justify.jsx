import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uqzgrzbdo.css';
import '../../css/y/y6v2fmqxx.css';
import '../../css/z/zvwj1nbbq.css';
import '../../css/a/asiyx6b6t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="uqzgrzbdo"/><path class="y6v2fmqxx"/><path class="zvwj1nbbq"/><path class="asiyx6b6t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:align-justify"} {...others} />);
}

export default Component;
