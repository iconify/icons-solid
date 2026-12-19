import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/c/c3xl8bcpw.css';
import '../../css/y/y329_ml9u.css';
import '../../css/b/be695bcig.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="c3xl8bcpw"/><path class="y329_ml9u"/></g><path class="be695bcig"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-right-duotone"} {...others} />);
}

export default Component;
