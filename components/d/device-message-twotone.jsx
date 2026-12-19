import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/abvaqrb3a.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/i/ihx2vebka.css';
import '../../css/o/o-txo173a.css';
import '../../css/j/jrf0zzb1i.css';
import '../../css/c/cq0szbq-m.css';
import '../../css/p/pg7hrhb4t.css';
import '../../css/m/m4rm26b0s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="abvaqrb3a"/><g class="fj-6xh4wb"><path class="ihx2vebka"/><path class="o-txo173a"/><path class="jrf0zzb1i"/></g><path class="cq0szbq-m"/><path class="pg7hrhb4t"/><path class="m4rm26b0s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:device-message-twotone"} {...others} />);
}

export default Component;
