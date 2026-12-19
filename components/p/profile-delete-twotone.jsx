import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/z/z2tlg316u.css';
import '../../css/d/dh6qfquhw.css';
import '../../css/d/di2gobcxa.css';
import '../../css/w/whainbbuj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><g class="n52mgrb1s"><path class="z2tlg316u"/><path class="dh6qfquhw"/></g><path class="di2gobcxa"/><path class="whainbbuj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:profile-delete-twotone"} {...others} />);
}

export default Component;
