import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zv6d6yb6t.css';
import '../../css/r/rccafab5y.css';
import '../../css/g/ggkkd5b4i.css';
import '../../css/f/fjj95tb2l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="zv6d6yb6t"/><path class="rccafab5y"/><path class="ggkkd5b4i"/><path class="fjj95tb2l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:trailer"} {...others} />);
}

export default Component;
