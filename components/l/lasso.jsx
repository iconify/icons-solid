import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ilrq7v6ly.css';
import '../../css/k/kcfrnpbpm.css';
import '../../css/n/nuc9vmbin.css';
import '../../css/x/xmv4qcbvz.css';
import '../../css/e/ecb9y1cuf.css';
import '../../css/d/dw-2zff9m.css';
import '../../css/y/ygb0zjbpz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ilrq7v6ly wm-shadow"/><path class="kcfrnpbpm wm-k"/><path class="nuc9vmbin wm-k"/><path class="wm-a xmv4qcbvz"/><path class="ecb9y1cuf wm-a"/><path class="dw-2zff9m wm-a"/><path class="wm-a ygb0zjbpz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:lasso"} {...others} />);
}

export default Component;
