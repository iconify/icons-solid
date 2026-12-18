import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ij6zwte6q.css';
import '../../css/y/y9_wczbqo.css';
import '../../css/r/rsibcc9ko.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="ij6zwte6q"/><circle class="y9_wczbqo"/><circle class="rsibcc9ko"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:therefore"} {...others} />);
}

export default Component;
