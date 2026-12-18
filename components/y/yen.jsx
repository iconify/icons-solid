import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z9chncciw.css';
import '../../css/v/v-iwg590k.css';
import '../../css/l/luqkfqb_f.css';
import '../../css/n/n9mxd6ntn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="z9chncciw"/><path class="v-iwg590k"/><path class="luqkfqb_f"/><path class="n9mxd6ntn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:yen"} {...others} />);
}

export default Component;
