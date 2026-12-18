import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/llz5onbva.css';
import '../../css/g/g12dszpqu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="llz5onbva"/><path class="g12dszpqu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:sun-fog"} {...others} />);
}

export default Component;
