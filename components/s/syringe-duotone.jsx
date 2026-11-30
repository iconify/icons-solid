import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/ds2fywbga.css';
import '../../css/s/sv1k58asx.css';
import '../../css/y/y8tb08rbt.css';
import '../../css/z/zg-dbqbfh.css';
import '../../css/n/n1kqk6b7z.css';
import '../../css/e/ea-y8ro8q.css';
import '../../css/p/py-5qbb1r.css';
import '../../css/b/b2awq0wsf.css';
import '../../css/e/ersdw8b_f.css';
import '../../css/x/xyqmkdcby.css';
import '../../css/e/enuqjidst.css';
import '../../css/t/t-6ok1jbi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ds2fywbga"/><path class="sv1k58asx"/><path class="y8tb08rbt"/><path class="zg-dbqbfh"/><path class="n1kqk6b7z"/><path class="ea-y8ro8q"/><path class="py-5qbb1r"/><path class="b2awq0wsf"/><path class="ersdw8b_f"/><path class="xyqmkdcby"/><path class="enuqjidst"/><path class="t-6ok1jbi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:syringe-duotone"} {...others} />);
}

export default Component;
