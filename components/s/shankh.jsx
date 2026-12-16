import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dsh5kxbnw.css';
import '../../css/z/zgdmwf9gf.css';
import '../../css/h/hu6jjld8g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="dsh5kxbnw"/><path class="zgdmwf9gf"/><path class="hu6jjld8g wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:shankh"} {...others} />);
}

export default Component;
