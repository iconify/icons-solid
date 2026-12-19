import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/c/clf_vznqh.css';
import '../../css/y/yww6pdbuq.css';
import '../../css/g/gyw6grbuk.css';
import '../../css/v/v2nmbtdke.css';
import '../../css/r/rnldkibio.css';
import '../../css/k/k7lz4gb8e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="clf_vznqh"/><path class="yww6pdbuq"/><path class="gyw6grbuk"/></g><path class="v2nmbtdke"/><path class="rnldkibio"/><path class="k7lz4gb8e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:photoshop-duotone"} {...others} />);
}

export default Component;
