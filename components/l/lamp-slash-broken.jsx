import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/s9nwxrb3i.css';
import '../../css/v/v2gm4cc1k.css';
import '../../css/e/ee5rx4b5f.css';
import '../../css/e/ea6qdgbrb.css';
import '../../css/q/qkrtrqibz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="s9nwxrb3i"/><path class="v2gm4cc1k"/><path class="ee5rx4b5f"/><path class="ea6qdgbrb"/><path class="qkrtrqibz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:lamp-slash-broken"} {...others} />);
}

export default Component;
