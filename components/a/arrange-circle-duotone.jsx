import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/u/u-6n093ms.css';
import '../../css/l/l-bhggb5o.css';
import '../../css/y/yxbkmdpcr.css';
import '../../css/h/hrcqyzbzt.css';
import '../../css/o/okmmwvbvu.css';
import '../../css/c/c2lmc5-wj.css';
import '../../css/b/b84i6sbup.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="u-6n093ms"/><path class="l-bhggb5o"/></g><path class="yxbkmdpcr"/><path class="hrcqyzbzt"/><path class="okmmwvbvu"/><path class="c2lmc5-wj"/><path class="b84i6sbup"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrange-circle-duotone"} {...others} />);
}

export default Component;
