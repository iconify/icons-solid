import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g56bh1bhs.css';
import '../../css/j/jf55bgb_a.css';
import '../../css/a/ame31xb3f.css';
import '../../css/h/hzp2ouboz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="g56bh1bhs"/><path class="jf55bgb_a"/><path class="ame31xb3f"/><path class="hzp2ouboz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:document-text-outline"} {...others} />);
}

export default Component;
