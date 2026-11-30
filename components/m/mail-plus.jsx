import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yfw0fabsp.css';
import '../../css/y/ygt7e-v9m.css';
import '../../css/a/a1xqah9ov.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="yfw0fabsp"/><path class="ygt7e-v9m"/><path class="a1xqah9ov"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:mail-plus"} {...others} />);
}

export default Component;
