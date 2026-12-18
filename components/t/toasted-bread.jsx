import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xcljgnb7f.css';
import '../../css/f/ft-xdob4n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xcljgnb7f"/><path class="ft-xdob4n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:toasted-bread"} {...others} />);
}

export default Component;
