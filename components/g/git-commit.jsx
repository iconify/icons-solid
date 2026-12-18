import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/we_qcx-bt.css';
import '../../css/f/fcz3-wtnx.css';
import '../../css/q/q-9nypbtt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="we_qcx-bt"/><path class="fcz3-wtnx"/><path class="q-9nypbtt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:git-commit"} {...others} />);
}

export default Component;
