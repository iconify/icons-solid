import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t-7lz5bmz.css';
import '../../css/i/ihvp90l6o.css';
import '../../css/y/yqp90naka.css';
import '../../css/x/x5ue36n6f.css';
import '../../css/x/xnupz1bqs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="t-7lz5bmz"/><circle class="ihvp90l6o"/><path class="yqp90naka"/><circle class="x5ue36n6f"/><path class="xnupz1bqs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:keychain"} {...others} />);
}

export default Component;
