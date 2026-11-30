import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/f2j4vdbep.css';
import '../../css/h/h4ur6gb8c.css';
import '../../css/p/p0rrbmbkl.css';
import '../../css/s/sekj3oble.css';
import '../../css/u/uu5dx5ekx.css';
import '../../css/v/v11ewjbes.css';
import '../../css/m/m_ednubfs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="f2j4vdbep"/><path class="h4ur6gb8c"/><path class="p0rrbmbkl"/><path class="sekj3oble"/><path class="uu5dx5ekx"/><path class="v11ewjbes"/><path class="m_ednubfs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:face-id"} {...others} />);
}

export default Component;
