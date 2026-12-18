import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/g_n4-zbul.css';
import '../../css/j/j1qhw3jqq.css';
import '../../css/v/vizt0bb6d.css';
import '../../css/p/p9zo7qrsa.css';
import '../../css/e/ec2ym7oxn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="g_n4-zbul"/><path class="j1qhw3jqq"/><path class="vizt0bb6d"/><path class="p9zo7qrsa"/><path class="ec2ym7oxn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:git-branch"} {...others} />);
}

export default Component;
