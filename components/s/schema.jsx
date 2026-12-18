import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hiwbs8bkj.css';
import '../../css/w/woemp4b5w.css';
import '../../css/k/kqdcrpbqx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="hiwbs8bkj"/><line x1="3" x2="11" y1="6.25" y2="6.25"/><rect class="woemp4b5w"/><line x1="13" x2="21" y1="16.75" y2="16.75"/><path class="kqdcrpbqx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:schema"} {...others} />);
}

export default Component;
