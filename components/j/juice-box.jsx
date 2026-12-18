import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/ge9i54wnf.css';
import '../../css/w/wserrwy3l.css';
import '../../css/s/s944_acva.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ge9i54wnf"/><line x1="5.5" x2="18.5" y1="11" y2="11"/><path class="wserrwy3l"/><circle class="s944_acva"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:juice-box"} {...others} />);
}

export default Component;
