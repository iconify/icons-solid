import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rptzglbte.css';
import '../../css/b/ba4vgpsul.css';
import '../../css/h/hm1rivb8w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rptzglbte"/><path class="ba4vgpsul"/><path class="hm1rivb8w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:chef-hat"} {...others} />);
}

export default Component;
