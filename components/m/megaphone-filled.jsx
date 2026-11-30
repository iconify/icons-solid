import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/c-bq7xb5f.css';
import '../../css/j/ju7mr52dt.css';
import '../../css/t/t8hqqactl.css';
import '../../css/i/i58tk4-wx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGLKpomeTw" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="c-bq7xb5f"/></mask><g mask="url(#SVGLKpomeTw)"><path class="ju7mr52dt"/><path class="t8hqqactl"/></g><path class="i58tk4-wx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:megaphone-filled"} {...others} />);
}

export default Component;
