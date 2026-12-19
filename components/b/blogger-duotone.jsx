import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/h/hask4umlf.css';
import '../../css/c/clf_vznqh.css';
import '../../css/f/f21u47b3r.css';
import '../../css/z/z_eqq5blx.css';
import '../../css/g/gfisulbcw.css';
import '../../css/v/v2nmbtdke.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="hask4umlf"/><path class="clf_vznqh"/></g><path class="f21u47b3r"/><path class="z_eqq5blx"/><path class="gfisulbcw"/><path class="v2nmbtdke"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:blogger-duotone"} {...others} />);
}

export default Component;
