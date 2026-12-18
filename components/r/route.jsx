import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/b__aelcei.css';
import '../../css/h/hqb71gbvp.css';
import '../../css/x/xn1puue5t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="b__aelcei"/><path class="hqb71gbvp"/><path class="xn1puue5t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:route"} {...others} />);
}

export default Component;
