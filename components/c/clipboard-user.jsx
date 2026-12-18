import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/ngdmzgb0l.css';
import '../../css/n/nn2mznbaj.css';
import '../../css/b/bz2zbef2f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ngdmzgb0l"/><rect class="nn2mznbaj"/><path class="bz2zbef2f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:clipboard-user"} {...others} />);
}

export default Component;
