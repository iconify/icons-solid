import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/x/xz3hocb3v.css';
import '../../css/z/z9-hy8mfv.css';
import '../../css/e/epu9o7b7j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGJJ5YXd6B" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="xz3hocb3v"/></mask><g mask="url(#SVGJJ5YXd6B)"><path class="z9-hy8mfv"/><path class="epu9o7b7j"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:mouth-filled"} {...others} />);
}

export default Component;
