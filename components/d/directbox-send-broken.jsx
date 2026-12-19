import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/ui7qhmauz.css';
import '../../css/f/f3ht2mbis.css';
import '../../css/b/bflvo6byv.css';
import '../../css/d/d6rph6n5k.css';
import '../../css/u/u6zals07a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ui7qhmauz"/><path class="f3ht2mbis"/><path class="bflvo6byv"/><path class="d6rph6n5k"/><path class="u6zals07a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:directbox-send-broken"} {...others} />);
}

export default Component;
