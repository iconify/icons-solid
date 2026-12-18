import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/o/oq_a58bgc.css';
import '../../css/g/gwdqo3j0l.css';
import '../../css/d/dy4e4tpwp.css';
import '../../css/f/fh7bh1bey.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGes043bSy" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="oq_a58bgc"/></mask></defs><g mask="url(#SVGes043bSy)"><path class="gwdqo3j0l"/></g><g mask="url(#SVGes043bSy)"><path class="dy4e4tpwp"/></g><path class="fh7bh1bey"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:printer"} {...others} />);
}

export default Component;
