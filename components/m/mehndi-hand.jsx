import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/yp2yy8bdi.css';
import '../../css/s/s0gxdecds.css';
import '../../css/u/us18pvb2i.css';
import '../../css/q/q4q76eb1h.css';
import '../../css/l/l-hdh0bes.css';
import '../../css/t/t5aq4ko6h.css';
import '../../css/l/laub6yw-g.css';
import '../../css/h/h4b6vybop.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wm-shadow yp2yy8bdi"/><path class="s0gxdecds wm-k"/><path class="us18pvb2i wm-k"/><path class="q4q76eb1h wm-k"/><path class="l-hdh0bes wm-k"/><path class="t5aq4ko6h wm-k"/><path class="laub6yw-g wm-shine"/><path class="h4b6vybop wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:mehndi-hand"} {...others} />);
}

export default Component;
