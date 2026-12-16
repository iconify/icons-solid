import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/b85dxdbas.css';
import '../../css/i/itj14gbeo.css';
import '../../css/g/gwb9oxubp.css';
import '../../css/h/how2lji5h.css';
import '../../css/u/uw48mma7c.css';
import '../../css/p/ptqbgdcub.css';
import '../../css/o/oa-_qqbxe.css';
import '../../css/s/s5n_-ovdf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="b85dxdbas wm-shadow"/><path class="itj14gbeo"/><path class="gwb9oxubp"/><path class="how2lji5h"/><path class="uw48mma7c"/><path class="ptqbgdcub wm-s"/><path class="oa-_qqbxe wm-s"/><path class="s5n_-ovdf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:image-play"} {...others} />);
}

export default Component;
