import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pxyw-abst.css';
import '../../css/x/xggn2lb1d.css';
import '../../css/r/rn7rv6bst.css';
import '../../css/h/h54_a1bhx.css';
import '../../css/e/evrhnijtb.css';
import '../../css/j/j41vs8bnu.css';
import '../../css/b/boyy_bcga.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="pxyw-abst wm-shadow"/><path class="wm-k xggn2lb1d"/><path class="rn7rv6bst wm-k"/><path class="h54_a1bhx wm-k"/><path class="evrhnijtb wm-k"/><path class="j41vs8bnu wm-a"/><path class="boyy_bcga wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:thandai"} {...others} />);
}

export default Component;
