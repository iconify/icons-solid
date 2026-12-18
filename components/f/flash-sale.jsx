import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o7vk70y4k.css';
import '../../css/d/d6ztiabgt.css';
import '../../css/d/dc3wa__oo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="o7vk70y4k"/><circle class="d6ztiabgt"/><path class="dc3wa__oo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:flash-sale"} {...others} />);
}

export default Component;
