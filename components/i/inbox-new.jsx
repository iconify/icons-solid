import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/j/j9oibyb_g.css';
import '../../css/p/p37xhb2ss.css';
import '../../css/y/yvpizobho.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="j9oibyb_g"/><path class="p37xhb2ss"/><path class="yvpizobho"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:inbox-new"} {...others} />);
}

export default Component;
