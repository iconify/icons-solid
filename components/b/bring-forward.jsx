import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xge84e-kl.css';
import '../../css/z/z5e364b4c.css';
import '../../css/b/bcvulx09v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xge84e-kl"/><rect class="z5e364b4c"/><line x1="15" x2="15" y1="12" y2="6"/><path class="bcvulx09v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bring-forward"} {...others} />);
}

export default Component;
