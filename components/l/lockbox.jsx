import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/d207so45a.css';
import '../../css/v/vpfn77bie.css';
import '../../css/e/e1280ibfl.css';
import '../../css/h/hpgrqibxj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="d207so45a"/><path class="vpfn77bie"/><circle class="e1280ibfl"/><path class="hpgrqibxj"/><line x1="14.25" x2="14.25" y1="15" y2="16.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:lockbox"} {...others} />);
}

export default Component;
