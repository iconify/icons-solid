import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h835spbdu.css';
import '../../css/c/cbfh2i3qy.css';
import '../../css/c/cn7ba3r4a.css';
import '../../css/g/gr0ydpb0u.css';
import '../../css/m/m8qxq4b2w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h835spbdu"/><line x1="4" x2="15" y1="20" y2="9"/><path class="cbfh2i3qy"/><circle class="cn7ba3r4a"/><circle class="gr0ydpb0u"/><circle class="m8qxq4b2w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:embedding"} {...others} />);
}

export default Component;
