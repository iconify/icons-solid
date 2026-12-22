import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/x/xxrttyboa.css';
import '../../css/j/jprdv0bjj.css';
import '../../css/c/cudqqub8y.css';
import '../../css/c/cpuywd2fi.css';
import '../../css/h/hiju0bblv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="xxrttyboa"/><path class="jprdv0bjj"/><path class="cudqqub8y"/><path class="cpuywd2fi"/><path class="hiju0bblv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:folder-tree"} {...others} />);
}

export default Component;
