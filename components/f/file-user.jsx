import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n72-og_gj.css';
import '../../css/x/xwi30xbpz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="n72-og_gj"/><path class="xwi30xbpz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:file-user"} {...others} />);
}

export default Component;
