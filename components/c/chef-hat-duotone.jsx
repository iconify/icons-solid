import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nh-9zpplr.css';
import '../../css/i/ig8k5lhpw.css';
import '../../css/j/jpx2l1bgx.css';
import '../../css/n/nl66y9men.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="nh-9zpplr"/><path class="ig8k5lhpw"/><path class="jpx2l1bgx"/><path class="nh-9zpplr"/><path class="nl66y9men"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:chef-hat-duotone"} {...others} />);
}

export default Component;
