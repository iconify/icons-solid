import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/ybfr2pbaf.css';
import '../../css/q/qswgoe75v.css';
import '../../css/f/fqc6w8b5l.css';
import '../../css/o/o-slvjo4a.css';
import '../../css/m/mpi9ywcgj.css';
import '../../css/s/s5cfbccbg.css';
import '../../css/m/mmdc0tboe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ybfr2pbaf"/><path class="qswgoe75v"/><path class="fqc6w8b5l"/><path class="o-slvjo4a"/><path class="mpi9ywcgj"/><path class="s5cfbccbg"/><path class="mmdc0tboe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:package-plus-duotone"} {...others} />);
}

export default Component;
