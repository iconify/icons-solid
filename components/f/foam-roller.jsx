import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bmqxagb9u.css';
import '../../css/f/f7mar0ucc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bmqxagb9u"/><path class="f7mar0ucc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:foam-roller"} {...others} />);
}

export default Component;
